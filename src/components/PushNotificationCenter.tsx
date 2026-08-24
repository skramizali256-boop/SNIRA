import React from 'react';
import { 
  Bell, 
  X, 
  Sparkles, 
  Tag, 
  Clock, 
  Check, 
  ArrowRight, 
  Flame,
  Volume2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PushNotificationCenter: React.FC = () => {
  const {
    isNotificationPanelOpen,
    setIsNotificationPanelOpen,
    notifications,
    markNotificationsAsRead,
    floatingNotification,
    dismissFloatingNotification,
    applyCoupon,
    setIsCartOpen,
    triggerSaleNotification
  } = useApp();

  return (
    <>
      {/* Floating Push Notification Toast Banner */}
      {floatingNotification && (
        <div 
          id="floating-push-toast"
          className="fixed top-20 right-4 sm:right-6 z-50 max-w-sm w-full bg-stone-900 text-stone-100 p-4 rounded-2xl shadow-2xl border border-amber-500/50 flex items-start gap-3 animate-slide-in"
        >
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
            <Flame className="w-5 h-5 text-amber-400 animate-pulse" />
          </div>

          <div className="flex-1 text-xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300">{floatingNotification.title}</span>
              <span className="text-[10px] text-stone-400">{floatingNotification.time}</span>
            </div>
            <p className="text-stone-300 text-[11px] leading-snug">
              {floatingNotification.message}
            </p>

            {floatingNotification.code && (
              <div className="pt-1.5 flex items-center gap-2">
                <button
                  onClick={() => {
                    applyCoupon(floatingNotification.code!);
                    setIsCartOpen(true);
                    dismissFloatingNotification();
                  }}
                  className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg text-[10px] flex items-center gap-1 transition-colors"
                >
                  <Tag className="w-3 h-3" />
                  <span>Apply Code {floatingNotification.code}</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={dismissFloatingNotification}
            className="text-stone-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Notification Center Slide Drawer */}
      {isNotificationPanelOpen && (
        <div 
          id="notifications-panel-backdrop"
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end"
          onClick={() => setIsNotificationPanelOpen(false)}
        >
          <div 
            id="notifications-panel"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200"
          >
            {/* Header */}
            <div className="p-4 bg-stone-900 text-stone-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif text-base font-bold">Notifications & Sales</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={markNotificationsAsRead}
                  className="text-[11px] text-amber-300 hover:underline"
                >
                  Mark all read
                </button>
                <button
                  onClick={() => setIsNotificationPanelOpen(false)}
                  className="p-1 text-stone-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Simulated Push Alert Trigger for Testing */}
            <div className="p-3 bg-amber-50 border-b border-amber-200 text-xs flex items-center justify-between">
              <span className="text-amber-900 font-medium">Test Real-time Push Alert</span>
              <button
                id="trigger-test-push-btn"
                onClick={() => {
                  triggerSaleNotification(
                    '⚡ Mega Discount: 20% OFF Chokers!',
                    'Limited 2-hour deal on all Brass & Agate necklaces with code SPARKLE50',
                    'SPARKLE50'
                  );
                }}
                className="px-2.5 py-1 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-[10px] font-bold shadow-xs transition-colors"
              >
                Send Test Alert
              </button>
            </div>

            {/* Notification List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-12 text-stone-400 text-xs">
                  No notifications yet.
                </div>
              ) : (
                notifications.map(item => (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-xl border text-xs space-y-1.5 transition-colors ${
                      item.read ? 'bg-white border-stone-200' : 'bg-amber-50/50 border-amber-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-stone-900">{item.title}</span>
                      <span className="text-[10px] text-stone-400">{item.time}</span>
                    </div>
                    <p className="text-stone-600 text-[11px] leading-relaxed">
                      {item.message}
                    </p>
                    {item.code && (
                      <div className="pt-1 flex items-center justify-between">
                        <span className="font-mono font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded text-[10px]">
                          CODE: {item.code}
                        </span>
                        <button
                          onClick={() => {
                            applyCoupon(item.code!);
                            setIsCartOpen(true);
                            setIsNotificationPanelOpen(false);
                          }}
                          className="text-amber-800 hover:text-amber-950 font-semibold text-[11px]"
                        >
                          Apply to Cart →
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-3 bg-stone-50 border-t border-stone-200 text-center text-[10px] text-stone-400">
              Push notifications active • Instant Mohanpur stock dispatch alerts
            </div>
          </div>
        </div>
      )}
    </>
  );
};
