import style from "./Card.module.scss";
const Card = ({ children }: { children: React.ReactNode }) => {
  return <div className={style["card"]}>{children}</div>;
};
export { Card };
