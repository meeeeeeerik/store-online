export function Error({ error, message = "Sorry, try again later" }) {
  return (
    <div className="fixed top-0 right-0 bottom-0 left-0 flex flex-col justify-center items-center">
      <div className="text-2xl mb-5">{message}</div>
      <div className="text-red-700 max-w-md">{error}</div>
    </div>
  );
}
