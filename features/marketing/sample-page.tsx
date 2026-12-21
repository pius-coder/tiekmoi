import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/ui/display";
import { ListIcon, ListItem, ListSection } from "@/components/ui/list";
import { NdopTexture } from "@/components/ui/ndop";

/** Une page d'établissement fictive, pour l'aperçu dans le cadre iPhone de la vitrine. */
export function SamplePage() {
  return (
    <div className="relative">
      <div className="relative h-40 overflow-hidden bg-accent-solid">
        <NdopTexture corner="top-right" size={190} seed={8} tone="on-accent" />
        <NdopTexture corner="bottom-left" size={100} seed={3} tone="on-accent" strength={0.6} />
      </div>
      <div className="relative -mt-10 flex flex-col gap-3.5 px-4 pb-8">
        <span className="grid size-[4.5rem] place-items-center rounded-[20px] bg-bg-surface text-title-2 text-accent-text shadow-raised squircle">
          SM
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-caption font-semibold tracking-[0.05em] text-accent-text uppercase">Boulangerie · Akwa</p>
          <p className="text-title-2 text-balance">Pâtisserie Saint-Michel</p>
          <p className="flex items-center gap-1.5 text-footnote font-medium text-success-text">
            <StatusDot /> Ouvert jusqu&apos;à 19 h 30
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="whatsapp" size="md" block>
            WhatsApp
          </Button>
          <Button variant="surface" size="md" block>
            <PhoneIcon />
            Appeler
          </Button>
        </div>
        <p className="text-subhead text-pretty">
          Pains, gâteaux d&apos;anniversaire et commandes pour vos événements. On répond en moins d&apos;une heure.
        </p>
        <ListSection>
          <ListItem
            leading={
              <ListIcon tone="danger">
                <MapPointIcon />
              </ListIcon>
            }
            title="Rue Joss, Akwa"
            subtitle="Itinéraire"
            chevron
          />
          <ListItem
            leading={
              <ListIcon tone="warning">
                <ClockCircleIcon />
              </ListIcon>
            }
            title="Horaires"
            subtitle="06:30 – 19:30"
            chevron
          />
        </ListSection>
      </div>
    </div>
  );
}
