/**
 * Simple typed event emitter.
 * Ported from flowcharting_base.ts GFEvents.
 */

type Uid = string;
type ConnectedChild = Map<Uid, CallableFunction>;

interface EventSource {
  uid: string;
}

export class GFEvents<Signal extends string> {
  private _declaredSignals: Signal[] = [];
  private _connectedChilds: Map<Signal, ConnectedChild> = new Map();

  static create<S extends string>(signals?: readonly S[]): GFEvents<S> {
    const event = new GFEvents<S>();
    if (signals) {
      event.declare(signals as unknown as S[]);
    }
    return event;
  }

  declare(signalName: S | S[]): this {
    if (Array.isArray(signalName)) {
      signalName.forEach((s) => this.declare(s));
      return this;
    }
    if (!this._declaredSignals.includes(signalName)) {
      this._declaredSignals.push(signalName);
    }
    return this;
  }

  connect(signalName: Signal, objRef: EventSource, callfn: CallableFunction): boolean {
    if (!this._declaredSignals.includes(signalName)) {
      return false;
    }
    let childs = this._connectedChilds.get(signalName);
    if (!childs) {
      childs = new Map();
      this._connectedChilds.set(signalName, childs);
    }
    childs.set(objRef.uid, callfn);
    return true;
  }

  disconnect(signalName: Signal, objRef: EventSource): void {
    const childs = this._connectedChilds.get(signalName);
    if (childs) {
      childs.delete(objRef.uid);
    }
  }

  emit(signalName: Signal, data?: unknown): Promise<unknown[]> {
    const childs = this._connectedChilds.get(signalName);
    if (!childs) {
      return Promise.resolve([]);
    }
    return Promise.all(Array.from(childs.values()).map((fn) => fn(data)));
  }

  clear(): void {
    this._connectedChilds.clear();
    this._declaredSignals = [];
  }
}

type S = string;
export type { EventSource };
