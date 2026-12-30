import { HiCheck, HiOutlineShoppingBag, HiPlus } from 'react-icons/hi2';
import Plate from '@/components/ui/plate';
import { demoRestaurant, formatPrice, sampleOrder, sampleOrderTotal } from '@/data/demo.data';
import { paymentLabels } from '@/data/offer.data';

const MENU = demoRestaurant.dishes.slice(0, 3);
const CATEGORIES = ['Fondos', 'Entradas', 'Bebidas'];
const ORDER_SUMMARY = sampleOrder.map((dish) => `${dish.shortName} ×1`).join(' · ');

/**
 * Celular con la carta de un restaurante de ejemplo. Cuenta una mini historia al cargar:
 * aparece el teléfono, se llenan los platos y llegan el pago y el pedido.
 * Usa animaciones CSS para no depender de JavaScript en lo primero que se ve.
 */
export default function MenuPhone() {
  return (
    <div
      role="img"
      aria-label={`Ejemplo de carta digital en un celular: el cliente elige sus platos y paga ${formatPrice(sampleOrderTotal)} con ${paymentLabels[0]}`}
      className="relative mx-auto w-full max-w-[330px]"
    >
      <div aria-hidden="true" className="absolute inset-x-8 bottom-4 top-16 rounded-[3rem] bg-terracota/25 blur-3xl" />

      <div className="relative rotate-[2deg] rounded-[2.7rem] bg-espresso p-2.5 shadow-calida motion-safe:animate-phone-in motion-safe:[animation-delay:200ms]">
        <div className="overflow-hidden rounded-[2.2rem] bg-crema">
          <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold">
            <span>12:30</span>
            <span className="h-5 w-20 rounded-full bg-espresso" />
            <span>5G</span>
          </div>

          <div className="px-5 pt-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-ambar font-title text-lg font-semibold">
                {demoRestaurant.initial}
              </span>
              <div>
                <p className="font-title text-lg font-semibold leading-tight">{demoRestaurant.name}</p>
                <p className="flex items-center gap-1.5 text-xs font-medium text-salvia">
                  <span className="size-1.5 rounded-full bg-salvia" /> Abierto · delivery y recojo
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-2 overflow-hidden text-xs font-medium">
              {CATEGORIES.map((category, index) => (
                <span
                  key={category}
                  className={`rounded-full px-3 py-1.5 ${
                    index === 0 ? 'bg-espresso text-crema' : 'border border-borde bg-white'
                  }`}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          <ul className="space-y-2.5 px-4 py-4">
            {MENU.map((dish, index) => {
              const inOrder = index < sampleOrder.length;
              return (
                <li
                  key={dish.name}
                  className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-suave motion-safe:animate-pop-in"
                  style={{ animationDelay: `${650 + index * 140}ms` }}
                >
                  <Plate colors={dish.colors} className="size-14" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{dish.name}</p>
                    <p className="truncate text-xs text-cafe">{dish.note}</p>
                    <p className="mt-0.5 text-sm font-semibold text-terracota">{formatPrice(dish.price)}</p>
                  </div>
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full text-white ${
                      inOrder ? 'bg-salvia' : 'bg-terracota'
                    }`}
                  >
                    {inOrder ? <HiCheck className="size-4" /> : <HiPlus className="size-4" />}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="px-4 pb-6">
            <div className="flex items-center justify-between rounded-2xl bg-terracota px-4 py-3.5 text-sm font-semibold text-white">
              <span className="flex items-center gap-2">
                <HiOutlineShoppingBag className="size-4" /> Ver pedido · {sampleOrder.length}
              </span>
              <span>{formatPrice(sampleOrderTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-3 -top-5 motion-safe:animate-pop-in motion-safe:[animation-delay:1300ms] sm:-left-20">
        <div className="flex items-center gap-3 rounded-2xl border border-borde bg-white px-4 py-3 shadow-calida motion-safe:animate-float motion-safe:[animation-delay:2s]">
          <span className="grid size-9 place-items-center rounded-full bg-salvia-suave text-salvia">
            <HiCheck className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold">Pago recibido</span>
            <span className="block text-xs text-cafe">
              {formatPrice(sampleOrderTotal)} · {paymentLabels[0]}
            </span>
          </span>
        </div>
      </div>

      <div className="absolute -bottom-6 -right-3 motion-safe:animate-pop-in motion-safe:[animation-delay:1700ms] sm:-right-16">
        <div className="rounded-2xl border border-borde bg-white px-4 py-3 shadow-calida motion-safe:animate-float motion-safe:[animation-delay:3s]">
          <span className="block text-xs font-semibold uppercase tracking-wide text-terracota">Nuevo pedido #128</span>
          <span className="mt-1 block text-sm">{ORDER_SUMMARY}</span>
        </div>
      </div>
    </div>
  );
}
