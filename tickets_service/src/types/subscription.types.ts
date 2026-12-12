export enum EventsEvent {
    CREATE_EVENT = 'create_event',
    CANCEL_EVENT = 'cancel_event'
}

export type TOPIC_TYPES = 'EventEvents'|'TocketsEvents'

export interface MessageType {
    headers?:Record<string,any>,
    event:EventsEvent,
    payload:Record<string,any>
}