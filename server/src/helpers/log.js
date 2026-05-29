function log(type, message, ip) {
  const timestamp = new Date().toISOString();

  if (ip) {
    console[type](
      `[${timestamp}] - [${type.toUpperCase()}] - ${message} - ${ip}`,
    );
  }

  console[type](`[${timestamp}] - [${type.toUpperCase()}] - ${message}`);
}

export default log;
