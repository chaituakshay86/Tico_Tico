export interface CloudWatchLoggingConfig {
  region: string;
  logGroupName: string;
  logStreamName: string;
  environment: string;
  serviceName: string;
  isConfigured: boolean;
}

export function getCloudWatchConfig(): CloudWatchLoggingConfig {
  const region = process.env.AWS_REGION || "us-east-1";
  const logGroupName = process.env.AWS_CLOUDWATCH_LOG_GROUP || "";
  const environment = process.env.NODE_ENV || "development";
  const serviceName = process.env.SERVICE_NAME || "ticotico-web";

  // Dynamic log stream strategy with date & instance identifier to prevent stream collisions
  const dateStr = new Date().toISOString().split("T")[0];
  const instanceId = process.env.HOSTNAME || process.env.INSTANCE_ID || "instance-1";
  const defaultStream = `ticotico-web/${environment}/${dateStr}/${instanceId}`;
  const logStreamName = process.env.AWS_CLOUDWATCH_LOG_STREAM || defaultStream;

  const isConfigured = Boolean(logGroupName);

  return {
    region,
    logGroupName,
    logStreamName,
    environment,
    serviceName,
    isConfigured,
  };
}
