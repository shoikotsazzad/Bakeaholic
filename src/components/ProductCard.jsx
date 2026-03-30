// Product tile — matches Magnolia Bakery card style: image, label, price placeholder
const ProductCard = ({ name, image, tag }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-sm border border-[#ccc] bg-[#f9f9f9] aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src =
              'https://placehold.co/400x400/c4dad1/00211a?text=' +
              encodeURIComponent(name);
          }}
        />
        {tag && (
          <span className="absolute top-2 left-2 bg-[#b32e4e] text-white text-[10px] font-['Jost'] uppercase tracking-widest px-2 py-0.5 rounded-sm">
            {tag}
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="font-['Cormorant_Garamond'] text-base font-semibold text-[#00211a] leading-snug">
          {name}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
