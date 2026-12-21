// Función programada de Netlify: una vez al día borra los descuentos vencidos.
export default async () => {
  const res = await fetch(`${process.env.URL}/api/cron/limpiar`, {
    headers: { authorization: `Bearer ${process.env.CRON_SECRET}` },
  });
  if (!res.ok) throw new Error(`La limpieza falló: ${res.status}`);
};

export const config = { schedule: "@daily" };
