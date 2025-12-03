import { useEffect, useState } from "react";
import {
  requestSmsPermission,
  readUpiSmsInbox,
  listenToIncomingUPISms,
  parseUpiSms,
} from "../modules/upiSmsManager";

export function useUPIDetector() {
  const [loading, setLoading] = useState(true);
  const [initialMessages, setInitialMessages] = useState<any[]>([]);
  const [liveMessages, setLiveMessages] = useState<any[]>([]);
  useEffect(() => {
    let unsub: (() => void) | null = null;

    async function init() {
      const granted = await requestSmsPermission();
      if (!granted) {
        setLoading(false);
        return;
      }

      try {
        const inbox = await readUpiSmsInbox(400);
        const upiMessages = inbox.filter((msg: any) =>
          /upi|imps|credited|debited|paytm|gpay|phonepe/i.test(msg.body)
        );
        const parsed = upiMessages.map((msg: any) => ({
          body: msg.body,
          date: msg.date,
          ...parseUpiSms(msg.body),
        }));
        const filteredData = parsed.filter((item) => item.amount);
        setInitialMessages(filteredData || []);

        unsub = listenToIncomingUPISms((msg) => {
          setLiveMessages((prev) => [msg, ...prev]);
        });
      } catch (e) {
        console.warn("UPI detector init error", e);
      } finally {
        setLoading(false);
      }
    }

    init();

    return () => {
      unsub && unsub();
    };
  }, []);

  return { loading, initialMessages, liveMessages };
}
