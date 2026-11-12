export interface ShipmentInfo {
  orderId: string;
  carrier: string;
  trackingNumber?: string;
  status: 'PENDING' | 'IN_TRANSIT' | 'DELIVERED';
}

export class FulfilmentService {
  static async recordShipment(_info: ShipmentInfo): Promise<boolean> {
    // TODO: Connect database queries once PostgreSQL provider is confirmed
    return true;
  }
}

