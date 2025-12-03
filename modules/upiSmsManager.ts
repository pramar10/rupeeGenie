import {
  NativeModules,
  NativeEventEmitter,
  PermissionsAndroid,
  Platform,
} from "react-native";

const { UPISmsModule } = NativeModules;
const emitter = new NativeEventEmitter(UPISmsModule);

export async function requestSmsPermission(): Promise<boolean> {
  if (Platform.OS !== "android") return false;

  const res = await PermissionsAndroid.requestMultiple([
    PermissionsAndroid.PERMISSIONS.READ_SMS,
    PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
  ]);

  const hasRead =
    res[PermissionsAndroid.PERMISSIONS.READ_SMS] ===
    PermissionsAndroid.RESULTS.GRANTED;
  const hasReceive =
    res[PermissionsAndroid.PERMISSIONS.RECEIVE_SMS] ===
    PermissionsAndroid.RESULTS.GRANTED;
  return hasRead && hasReceive;
}

// ----------- PATTERN MATCHERS -----------------

export function parseUpiSms(body: string) {
  const text = body.replace(/\n/g, " ").trim();

  // Transaction keywords
  const isTransaction = /credited|debited|paid|received|sent|deposit|UPI/i.test(
    text
  );
  const isInitiated = /initiated|registration/i.test(text);
  if (isInitiated) return null;
  if (!isTransaction) return null; // Ignore non-transactional messages

  // ------- AMOUNT --------
  const amount =
    text
      .match(/(?:Rs\.?|INR|₹)\s*([0-9,]+(?:\.\d+)?)/i)?.[1]
      ?.replace(/,/g, "") ?? null;

  // ------- UPI ID --------
  const upiId =
    text.match(/[a-zA-Z0-9.\-_]+@[a-zA-Z]+/i)?.[0] ??
    text.match(/UPI(?: ID)?:?\s*([a-zA-Z0-9.\-_]+@[a-zA-Z]+)/i)?.[1] ??
    null;

  // ------- TRANSACTION TYPE --------
  const type = /credited|received|deposit/i.test(text)
    ? "CREDIT"
    : /debited|sent|paid|payment/i.test(text)
    ? "DEBIT"
    : null;

  // ------- MERCHANT / SENDER NAME --------
  let merchant: string | null = null;

  // 1️⃣ Look for "to|from|paid to|credited from|sent to" patterns
  const m1 = text.match(
    /(to|from|paid to|credited from|sent to|payment to|received from)\s+([A-Za-z0-9 @._-]+)/i
  )?.[2];

  if (m1) merchant = m1.trim();

  // 2️⃣ Look for pattern: "amount ...; MERCHANT credited/debited"
  if (!merchant) {
    const m2 = text.match(
      /(?:Rs\.?|INR|₹)?\s*[0-9,]+(?:\.\d+)? on .*?; ([A-Za-z ]+) (credited|debited)/i
    );
    if (m2) merchant = m2[1].trim();
  }

  // 3️⃣ Fallback generic patterns
  if (!merchant) {
    const m3 = text.match(/merchant:? ([A-Za-z0-9 @._-]+)/i)?.[1];
    if (m3) merchant = m3.trim();
  }

  return {
    amount,
    merchant,
    upiId,
    type,
  };
}

export async function readUpiSmsInbox(limit = 200): Promise<any[]> {
  if (!UPISmsModule || !UPISmsModule.readInbox) {
    throw new Error(
      "Native module UPISmsModule.readInbox is not available. Are you running a dev build?"
    );
  }

  const msgs = await UPISmsModule.readInbox(limit);
  return msgs;
}

export function listenToIncomingUPISms(callback: (msg: any) => void) {
  if (!UPISmsModule || !UPISmsModule.startListening) {
    throw new Error(
      "Native module UPISmsModule.startListening is not available. Are you running a dev build?"
    );
  }

  const sub = emitter.addListener("UPI_SMS_RECEIVED", (payload) => {
    if (/upi|imps|credited|debited|paytm|gpay|phonepe/i.test(payload)) {
      const parsed = parseUpiSms(payload);
      callback({
        payload,
        date: Date.now(),
        ...parsed,
      });
    }
    // callback(payload);
  });

  UPISmsModule.startListening();

  return () => {
    try {
      UPISmsModule.stopListening();
    } catch (e) {
      // ignore
    }
    sub.remove();
  };
}
