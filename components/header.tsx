interface HeaderProps {
  title: string;
  description?: string;
  className?: string;
}

const Header = ({ title, description, className }: HeaderProps) => {
  return (
    <div className={`flex flex-col text-center ${className}`}>
      <p
        className="text-2xl md:text-4xl lg:text-6xl font-light 
                    bg-gradient-to-r from-emerald-400 via-sky-300 to-blue-500 
                    bg-clip-text text-transparent p-2"
      >
        {title}
      </p>
      {description && <p className="text-muted-foreground text-md md:text-2xl mt-1">{description}</p>}
    </div>
  );
};

export default Header;
