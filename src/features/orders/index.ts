import { Order, OrderStatus } from '@/types';

export class OrderService {
  static async getOrderById(_id: string): Promise<Order | null> {
    // TODO: Connect database queries once PostgreSQL provider is confirmed
    return null;
  }

  static async updateOrderStatus(
    _orderId: string,
    _newStatus: OrderStatus
  ): Promise<boolean> {
    // TODO: Connect database queries
    return true;
  }
}

export * from '@/types';

