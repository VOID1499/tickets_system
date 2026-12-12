import { Kafka, logLevel, type Consumer, type Producer } from "kafkajs";
import { envs } from "./envs.js";

const kafka = new Kafka({
  clientId: envs.CLIENT_ID,
  brokers: envs.BROKERS,
  logLevel: logLevel.INFO
});

// Crear tópicos
export const createTopics = async (topics: string[]) => {
  const admin = kafka.admin();

  try {
    await admin.connect();

    const topicsConfig = topics.map((t) => ({
      topic: t,
      numPartitions: 3,
      replicationFactor: 1
    }));

    return await admin.createTopics({
      topics: topicsConfig,
      waitForLeaders: true
    });

  } finally {
    await admin.disconnect();
  }
};

// Conectar Producer
export const connectProducer = async (): Promise<Producer> => {
  const producer = kafka.producer();

  await producer.connect();

  return producer;
};

// Desconectar Producer
export const disconnectProducer = async (producer: Producer) => {
  await producer.disconnect();
};

// Crear y conectar Consumer
export const connectConsumer = async (): Promise<Consumer> => {
  const consumer = kafka.consumer({
    groupId: envs.GROUP_ID
  });

  await consumer.connect();

  return consumer;
};

// Desconectar Consumer
export const disconnectConsumer = async (consumer: Consumer) => {
  await consumer.disconnect();
};