import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const generateMessage = () => {
    let message = "Hello, I want to order:\n\n";

    cart.forEach((item) => {
      message += `${item.name} x${item.quantity} - ₦${
        item.price * item.quantity
      }\n`;
    });

    message += `\nTotal: ₦${total}`;

    return encodeURIComponent(message);
  };

  return (
    <div className="fixed bottom-5 right-5 bg-white shadow-2xl p-5 rounded-xl w-72 z-50">

      <h2 className="font-bold mb-3">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-sm text-gray-500">Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="text-sm mb-2">
              {item.name} x{item.quantity}
            </div>
          ))}

          <p className="font-bold mt-2">Total: ₦{total}</p>

          <a
            href={`https://wa.me/2347072313368?text=${generateMessage()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 bg-green-500 text-white text-center py-2 rounded-lg"
          >
            Order via WhatsApp
          </a>

          <button
            onClick={clearCart}
            className="mt-2 text-red-500 text-sm"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}