export interface ReceiptItem {
  name: string;
  quantity: number;
  price: number;

  /**
   * Friends assigned to this item.
   * This field is added on the frontend after the AI
   * extracts the receipt.
   */
  assignedFriends?: string[];
}

export interface Receipt {
  restaurant: string;

  items: ReceiptItem[];

  serviceCharge: number;

  cgst: number;

  sgst: number;

  total: number;
}
