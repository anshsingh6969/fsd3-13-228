const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <div className="max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <img src={thumbnail} alt={title} className="h-52 w-full object-cover" />
      <div className="p-4">
        <h3 className="line-clamp-2 text-base font-semibold text-slate-900">
          {title}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-indigo-600">₹{price}</span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-medium text-amber-800">
            ★ {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;