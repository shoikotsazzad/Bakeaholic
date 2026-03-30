// Reusable button — matches Magnolia Bakery pill-shaped style
const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base =
    'inline-flex items-center justify-center rounded-full font-lato text-base uppercase tracking-widest transition-all duration-200 cursor-pointer border-2 px-12 h-11';

  const variants = {
    primary:
      'bg-[#b32e4e] border-[#b32e4e] text-white hover:bg-[#9a2742] hover:border-[#9a2742]',
    secondary:
      'bg-[#c4dad1] border-[#c4dad1] text-[#4d2a05] hover:bg-[#dbeae9] hover:border-[#dbeae9]',
    outline:
      'bg-transparent border-[#00211a] text-[#00211a] hover:bg-[#00211a] hover:text-white',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
