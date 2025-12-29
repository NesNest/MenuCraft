type Props = {
  onClick?: () => void;
  children: React.ReactNode;
};
const Button = ({ children, onClick }: Props) => {
  return <button onClick={onClick}>{children}</button>;
};

export default Button;
