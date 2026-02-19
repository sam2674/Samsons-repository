
import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, PhoneOff, Waves, Volume2, Info } from 'lucide-react';
import { GoogleGenAI, Modality, LiveServerMessage, Blob } from '@google/genai';

// Audio Helpers
function encode(bytes: Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function createBlob(data: Float32Array): Blob {
  const int16 = new Int16Array(data.length);
  for (let i = 0; i < data.length; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

const LiveSupport: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const stopCall = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (outputAudioContextRef.current) {
      outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }
    setIsActive(false);
    setStatus('idle');
    nextStartTimeRef.current = 0;
  };

  const startCall = async () => {
    setStatus('connecting');
    setIsActive(true);

    try {
      // Create a new GoogleGenAI instance using process.env.API_KEY directly
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setStatus('connected');
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              if (isMuted) return;
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              // Ensure data is sent only after the session promise resolves
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              const ctx = outputAudioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error(e);
            setStatus('error');
          },
          onclose: () => {
            stopCall();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: 'You are a helpful voice support agent. Speak concisely and naturally.',
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setStatus('error');
      setIsActive(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl p-8 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full blur-[100px] animate-pulse"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white">
              <Mic size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Nexus Voice Assistance</h2>
              <p className="text-sm text-slate-400">Real-time low latency audio support</p>
            </div>
          </div>
          <div className="px-3 py-1 bg-slate-800 rounded-full border border-slate-700 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-emerald-500' : 'bg-slate-500'}`}></div>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{status}</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center">
          {!isActive ? (
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-indigo-600/10 border-2 border-indigo-600/20 rounded-full flex items-center justify-center mx-auto group">
                <Mic size={40} className="text-indigo-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">Need a human-like conversation?</h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  Our voice-native support engine can handle complex queries via high-fidelity audio.
                </p>
              </div>
              <button
                onClick={startCall}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-2xl shadow-xl shadow-indigo-900 transition-all active:scale-95"
              >
                Start Voice Support
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-12 w-full">
              <div className="flex gap-1 items-end h-32">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 bg-indigo-500 rounded-full animate-wave"
                    style={{ 
                      height: status === 'connected' ? '100%' : '10%',
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: status === 'connected' ? '1s' : '0s'
                    }}
                  ></div>
                ))}
              </div>
              
              <div className="grid grid-cols-3 gap-8 w-full max-w-md">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={`flex flex-col items-center gap-3 p-4 rounded-2xl transition-all ${isMuted ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-400'}`}
                >
                  <div className="w-14 h-14 rounded-full bg-current/10 flex items-center justify-center border border-current/20">
                    {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                  </div>
                  <span className="text-xs font-semibold uppercase">{isMuted ? 'Muted' : 'Mute'}</span>
                </button>

                <button 
                  onClick={stopCall}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-rose-600 text-white shadow-lg shadow-rose-900/50 hover:bg-rose-700 transition-all active:scale-95"
                >
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                    <PhoneOff size={24} />
                  </div>
                  <span className="text-xs font-semibold uppercase">End Call</span>
                </button>

                <div className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-slate-800 text-slate-400">
                  <div className="w-14 h-14 rounded-full bg-current/10 flex items-center justify-center border border-current/20">
                    <Volume2 size={24} />
                  </div>
                  <span className="text-xs font-semibold uppercase">Volume</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex gap-3">
          <Info className="text-indigo-400 shrink-0" size={20} />
          <p className="text-xs text-slate-400 leading-relaxed">
            Nexus Voice uses 16kHz PCM audio streaming for ultra-low latency. Make sure you've granted microphone permissions in your browser to continue.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes wave {
          0%, 100% { height: 15%; }
          50% { height: 80%; }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LiveSupport;
