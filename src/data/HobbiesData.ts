import DirectionsRunOutlined from "@mui/icons-material/DirectionsRunOutlined";
import FlightTakeoffOutlined from "@mui/icons-material/FlightTakeoffOutlined";
import VolunteerActivismOutlined from "@mui/icons-material/VolunteerActivismOutlined";

import type { IHobby } from "~/model/IHobby";

export const hobbiesList: IHobby[] = [
  {
    icon: DirectionsRunOutlined,
    fr: {
      title: "Course à pieds",
      description:
        "Participations au semi-marathon de Paris (2017 et 2018), à l'Écotrail 30km (2019) et à la No Finish Line Paris 2023 avec une équipe de coureurs de l'entreprise."
    },
    en: {
      title: "Running",
      description:
        "Paris half marathon (2017 and 2018), Ecotrail 30km (2019) and No Finish Line Paris 2023 with a team of runners from my company."
    }
  },
  {
    icon: VolunteerActivismOutlined,
    fr: {
      title: "Bénévolat",
      description: "Actions de bénévolat pour des évènements sportifs et culturels à Paris et à Montréal."
    },
    en: {
      title: "Volunteering",
      description: "Volunteering for sports and cultural events in Paris and Montréal."
    }
  },
  {
    icon: FlightTakeoffOutlined,
    fr: {
      title: "Voyages",
      description: "Japon, Canada, États-Unis (New York et côte ouest), Londres et Hong Kong."
    },
    en: {
      title: "Travel",
      description: "Japan, Canada, United States (New York and west coast), London and Hong Kong."
    }
  }
];
