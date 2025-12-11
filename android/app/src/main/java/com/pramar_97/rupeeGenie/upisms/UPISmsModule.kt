package com.rupeegenie.upisms

import android.content.BroadcastReceiver
import android.content.ContentResolver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.database.Cursor
import android.net.Uri
import android.os.Bundle
import android.provider.Telephony
import android.util.Log
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import com.facebook.react.modules.core.DeviceEventManagerModule

class UPISmsModule(private val reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

private var receiver: BroadcastReceiver? = null
private val TAG = "UPISmsModule"

override fun getName(): String {
return "UPISmsModule"
}

@ReactMethod
fun readInbox(limit: Int, promise: Promise) {
try {
val uri = Uri.parse("content://sms/inbox")
val resolver: ContentResolver = reactContext.contentResolver
val cursor: Cursor? = resolver.query(uri, null, null, null, "date DESC")
val results: WritableArray = Arguments.createArray()

cursor?.use {
var count = 0
while (it.moveToNext()) {
if (limit > 0 && count >= limit) break
val body = it.getString(it.getColumnIndexOrThrow("body"))
val date = it.getLong(it.getColumnIndexOrThrow("date"))
val address = it.getString(it.getColumnIndexOrThrow("address"))

val map: WritableMap = Arguments.createMap()
map.putString("body", body)
map.putDouble("date", date.toDouble())
map.putString("address", address)

results.pushMap(map)
count++
}
}
promise.resolve(results)
} catch (e: Exception) {
Log.e(TAG, "readInbox error", e)
promise.reject("READ_INBOX_ERROR", e)
}
}

@ReactMethod
fun startListening() {
if (receiver != null) return

receiver = object : BroadcastReceiver() {
override fun onReceive(context: Context?, intent: Intent?) {
try {
// Extract SMS message(s)
val bundle: Bundle? = intent?.extras
if (bundle == null) return

val pdusObj = bundle.get("pdus") as? Array<*>
if (pdusObj == null) return

for (pdu in pdusObj) {
val format = bundle.getString("format")
val smsMessage = if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
Telephony.Sms.Intents.getMessagesFromIntent(intent)[0]
} else {
Telephony.Sms.Intents.getMessagesFromIntent(intent)[0]
}

val msgBody = smsMessage.messageBody
val origin = smsMessage.originatingAddress

// Build map
val map: WritableMap = Arguments.createMap()
map.putString("body", msgBody)
map.putString("address", origin)
map.putDouble("date", System.currentTimeMillis().toDouble())

// Emit to JS
reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
.emit("UPI_SMS_RECEIVED", map)
}
} catch (e: Exception) {
Log.e(TAG, "onReceive error", e)
}
}
}

val filter = IntentFilter("android.provider.Telephony.SMS_RECEIVED")
filter.priority = IntentFilter.SYSTEM_HIGH_PRIORITY
reactContext.registerReceiver(receiver, filter)
}

@ReactMethod
fun stopListening() {
try {
receiver?.let {
reactContext.unregisterReceiver(it)
}
receiver = null
} catch (e: Exception) {
Log.w(TAG, "stopListening error", e)
}
}
}
