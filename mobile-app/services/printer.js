import {
  BluetoothEscposPrinter
} from "@brooons/react-native-bluetooth-escpos-printer";

export const printBill = async (order) => {
  try {
    // Set alignment to center for the header
    await BluetoothEscposPrinter.printerAlign(BluetoothEscposPrinter.ALIGN.CENTER);
    await BluetoothEscposPrinter.printText(
      "🍹 FRUTERIA 🍹\n\n",
      { fontweight: 1, widthtimes: 1, heighttimes: 1 }
    );

    await BluetoothEscposPrinter.printerAlign(BluetoothEscposPrinter.ALIGN.LEFT);
    await BluetoothEscposPrinter.printText(
      `Token: ${order.token}\n`,
      {}
    );
    await BluetoothEscposPrinter.printText(
      `Mobile: ${order.mobile}\n\n`,
      {}
    );

    await BluetoothEscposPrinter.printText(
      "--------------------------------\n",
      {}
    );

    for (const item of order.items) {
      // column widths for a standard 58mm printer (usually 32 chars total)
      await BluetoothEscposPrinter.printColumn(
        [20, 4, 8],
        [BluetoothEscposPrinter.ALIGN.LEFT, BluetoothEscposPrinter.ALIGN.CENTER, BluetoothEscposPrinter.ALIGN.RIGHT],
        [item.name, `x${item.qty}`, `₹${item.price}`],
        {}
      );
    }

    await BluetoothEscposPrinter.printText(
      "--------------------------------\n",
      {}
    );

    if (order.discount > 0) {
      await BluetoothEscposPrinter.printColumn(
        [20, 12],
        [BluetoothEscposPrinter.ALIGN.LEFT, BluetoothEscposPrinter.ALIGN.RIGHT],
        ["DISCOUNT", `-₹${order.discount}`],
        {}
      );
    }

    await BluetoothEscposPrinter.printColumn(
      [16, 16],
      [BluetoothEscposPrinter.ALIGN.LEFT, BluetoothEscposPrinter.ALIGN.RIGHT],
      ["TOTAL", `₹${order.total}`],
      { fontweight: 1, widthtimes: 1 }
    );
    await BluetoothEscposPrinter.printerAlign(BluetoothEscposPrinter.ALIGN.CENTER);
    await BluetoothEscposPrinter.printText("\nThank You ❤️\n", {});

    // Feed paper so the text is fully visible above the tear bar
    await BluetoothEscposPrinter.printText("\n\n\n", {});
    
  } catch (err) {
    console.error("Printer Error:", err); // Log the error for debugging
    // Re-throw the error so the calling component can handle it (e.g., show a user-friendly message)
    throw new Error("Failed to print bill. Please check printer connection and try again.");
  }
};