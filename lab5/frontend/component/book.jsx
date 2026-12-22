function Book(props) {
  return (
    <div className="max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <img
        src={props.image}
        alt={props.name}
        className="h-56 w-full object-cover"
      />
      <div className="p-4">
        <h1 className="line-clamp-2 text-lg font-semibold text-slate-900">
          {props.name}
        </h1>
        <div className="mt-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-indigo-600">
            ₹{props.price}
          </h2>
          <h2 className="rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-medium text-amber-800">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;