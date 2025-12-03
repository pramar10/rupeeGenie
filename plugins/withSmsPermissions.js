module.exports = function withSmsPermissions(config) {
  config.android = config.android || {};
  config.android.permissions = config.android.permissions || [];

  config.android.permissions.push(
    "android.permission.READ_SMS",
    "android.permission.RECEIVE_SMS",
    "android.permission.SEND_SMS"
  );

  return config;
};
