export function Button(props) {
  return (
    <button
      className="w-full cursor-pointer py-2 rounded border-[1px] transition-all hover:border-black text-xs"
      {...props}
    />
  );
}
