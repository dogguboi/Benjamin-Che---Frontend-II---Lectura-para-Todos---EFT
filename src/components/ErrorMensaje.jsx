export default function ErrorMensaje({ mensaje }) {
  return (
    <p role="alert" className="rounded-xl border-l-4 border-alerta bg-alerta-light p-5 font-bold text-alerta">
      {mensaje}
    </p>
  );
}
