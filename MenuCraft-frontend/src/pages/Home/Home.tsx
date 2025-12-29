import Button from "../../components/Button/Button.tsx";
type HomeProps = {
  onCreateWeek: (days: number) => void;
};

const Home = ({ onCreateWeek }: HomeProps) => {
  return (
    <div>
      <div>
        <h1>Sin recetas para la semana</h1>
        <p>Configura tu semana para empezar la planificación de tus comidas.</p>
      </div>

      <div>
        <p>Días de la semana</p>

        <div>
          <p>7</p>
          {/* aquí luego van + / - */}
        </div>
        <Button onClick={onCreateWeek}>CREAR</Button>

        <div>
          <p>¿Quieres algo más específico?</p>
          <Button>Agregar receta</Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
