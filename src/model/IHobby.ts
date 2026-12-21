import type { SvgIconComponent } from "@mui/icons-material";

import type { ITranslatableElement } from "~/model/ITranslatableElement";

// Hobby of the CV: its translated title and description, and the icon shown before the title
export type IHobby = ITranslatableElement & { icon: SvgIconComponent };
