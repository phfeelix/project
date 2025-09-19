import { FileText, Theater, Building2, Ban, LucideProps } from 'lucide-react';
import { ForwardRefExoticComponent, RefAttributes } from 'react';

export interface Rule {
  id: string;
  title: string;
  content: string[];
  highlights?: string[];
}

export interface RuleCategory {
  id: string;
  title: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  rules: Rule[];
}

export const rulesData: RuleCategory[] = [
  {
    id: "general",
    title: "Regras Gerais",
    icon: FileText,
    rules: [
      {
        id: "respect",
        title: "Respeito e Conduta",
        content: [
          "Sempre mantenha o respeito entre jogadores, independente da situação RP.",
          "Não é permitido ofender, humilhar ou discriminar outros jogadores.",
          "Conflitos IC (In Character) devem permanecer no jogo, nunca levar para OOC.",
          "Use o chat OOC apenas quando necessário e de forma educada."
        ],
        highlights: [
          "Desrespeito recorrente pode resultar em banimento permanente."
        ]
      },
      {
        id: "metagaming",
        title: "Proibido Metagaming",
        content: [
          "Não use informações obtidas fora do personagem (Discord, stream, etc).",
          "Informações do mapa, nomes de jogadores ou situações não devem ser usadas IC.",
          "Coordenadas e localizações devem ser descobertas através do roleplay.",
          "Não é permitido usar informações de mortes anteriores do personagem."
        ]
      },
    ]
  },
  {
    id: "roleplay",
    title: "Roleplay",
    icon: Theater,
    rules: [
      {
        id: "character",
        title: "Desenvolvimento de Personagem",
        content: [
          "Seu personagem deve ter uma história coerente e realista.",
          "Mantenha consistência na personalidade e comportamento do personagem.",
          "Não crie personagens com habilidades sobrenaturais ou irreais.",
          "O desenvolvimento deve ser gradual e através de experiências RP."
        ]
      },
      {
        id: "combat",
        title: "RP de Combate",
        content: [
          "Sempre priorize o roleplay antes do combate.",
          "Dê oportunidade para o outro jogador reagir e desenvolver a cena.",
          "Não abuse de mecânicas do jogo para vantagem injusta.",
          "Respeite o /me e /do para ações e descrições detalhadas."
        ],
        highlights: [
          "RDM (Random Death Match) é estritamente proibido."
        ]
      }
    ]
  },
  {
    id: "factions",
    title: "Facções",
    icon: Building2,
    rules: [
      {
        id: "organization",
        title: "Organização e Hierarquia",
        content: [
          "Respeite a hierarquia estabelecida dentro da sua organização.",
          "Líderes devem ser escolhidos através de RP consistente e aprovação da administração.",
          "Não forme alianças irreais ou que quebrem o realismo do servidor.",
          "Conflitos entre facções devem ter motivação IC clara e bem desenvolvida."
        ]
      },
      {
        id: "territory",
        title: "Territórios e Conflitos",
        content: [
          "Disputas territoriais devem ser desenvolvidas através de RP elaborado.",
          "Não declare guerra sem motivo IC válido e desenvolvimento prévio.",
          "Respeite acordos de paz e trocas estabelecidas no roleplay.",
          "Guerras devem ter consequências realistas para ambos os lados."
        ]
      }
    ]
  },
  {
    id: "prohibitions",
    title: "Proibições",
    icon: Ban,
    rules: [
      {
        id: "cheating",
        title: "Trapaças e Modificações",
        content: [
          "Uso de cheats, hacks ou modificações não autorizadas é banimento permanente.",
          "Não abuse de bugs ou glitches do jogo para obter vantagens.",
          "Reporte bugs encontrados à administração ao invés de explorá-los.",
          "Modificações visuais devem ser aprovadas previamente pela administração."
        ],
        highlights: [
          "Qualquer tipo de hack resulta em banimento permanente imediato."
        ]
      },
      {
        id: "advertising",
        title: "Publicidade e Links Externos",
        content: [
          "Proibido divulgar outros servidores ou comunidades.",
          "Não compartilhe links suspeitos ou maliciosos no chat.",
          "Vendas de itens do jogo por dinheiro real são estritamente proibidas.",
          "Streams e gravações devem respeitar a privacidade dos outros jogadores."
        ]
      }
    ]
  }
];