
import React, { useState } from 'react';
import { Package, Search, ChevronRight, Truck, CheckCircle2, MapPin } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';
import { Order } from '../types';

const OrderTracking: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
      <div className="lg:col-span-1 space-y-4 h-full flex flex-col">
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Your Recent Orders</h3>
          <div className="space-y-3">
            {MOCK_ORDERS.map(order => (
              <button
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedOrder?.id === order.id 
                    ? 'border-indigo-600 bg-indigo-50/50' 
                    : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-indigo-600">{order.id}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' :
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-800 truncate">{order.items.join(', ')}</p>
                <p className="text-xs text-slate-500 mt-1">{order.date} • ${order.total}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
          <h4 className="font-bold text-indigo-900 mb-2">Custom Order?</h4>
          <p className="text-xs text-indigo-700 leading-relaxed mb-4">
            Can't find your order? Enter your ID below or contact support.
          </p>
          <div className="relative">
            <input 
              type="text" 
              placeholder="NX-XXXXX" 
              className="w-full pl-4 pr-10 py-3 bg-white border border-indigo-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-400" />
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-full flex flex-col">
        {selectedOrder ? (
          <div className="p-8 space-y-8 overflow-y-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Status Tracking</p>
                <h2 className="text-2xl font-bold text-slate-800">Order {selectedOrder.id}</h2>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-all">
                  Request Support
                </button>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-50 transition-all">
                  Invoice PDF
                </button>
              </div>
            </div>

            {/* Tracking Progress */}
            <div className="relative py-4">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 rounded-full"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-indigo-600 -translate-y-1/2 rounded-full transition-all duration-1000"
                style={{ width: selectedOrder.status === 'Delivered' ? '100%' : selectedOrder.status === 'Shipped' ? '66%' : '33%' }}
              ></div>
              <div className="relative flex justify-between">
                {[
                  { label: 'Confirmed', icon: <CheckCircle2 size={20} />, active: true },
                  { label: 'Processing', icon: <Package size={20} />, active: true },
                  { label: 'In Transit', icon: <Truck size={20} />, active: selectedOrder.status !== 'Processing' },
                  { label: 'Delivered', icon: <MapPin size={20} />, active: selectedOrder.status === 'Delivered' }
                ].map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                      step.active ? 'bg-indigo-600 border-indigo-100 text-white shadow-lg shadow-indigo-100' : 'bg-white border-slate-50 text-slate-300'
                    }`}>
                      {step.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${step.active ? 'text-slate-800' : 'text-slate-400'}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Order Details</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">{item}</span>
                      <span className="font-semibold text-slate-700">1x</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-sm font-bold pt-2 border-t border-slate-50">
                    <span className="text-slate-800">Total Charged</span>
                    <span className="text-indigo-600">${selectedOrder.total}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Delivery Address</h4>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Alex Thompson<br />
                    123 Innovation Drive<br />
                    Suite 450, Tech Valley<br />
                    California, 94043
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-6">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
              <Package size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800">Select an order to track</h3>
              <p className="text-slate-500 max-w-sm">
                Get real-time updates, shipping logs, and estimated delivery dates for your Nexus purchases.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
