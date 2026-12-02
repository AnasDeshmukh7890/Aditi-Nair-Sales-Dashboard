
const API_URL = `${import.meta.env.BASE_URL}api/transactions.json`;

export async function fetchTransactions() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to load transactions");
  }

  const data = await response.json();

  if (
    !data ||
    !Array.isArray(data.transactions) ||
    !data.transactions.every((item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.date === "string" &&
      typeof item.product === "string" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      Number.isInteger(item.amount) &&
      ["Paid", "Pending", "Refunded"].includes(item.status)
    )
  ) {
    throw new Error("Invalid transactions data");
  }

  return data.transactions;
}
