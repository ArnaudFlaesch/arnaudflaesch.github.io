import type { ReactNode } from "react";

export default function DetailBlock({ title, children }: Readonly<{ title: ReactNode; children: ReactNode }>) {
  return (
    <div className="detail-block">
      <div className="block-title">{title}</div>
      <div className="detail-info">{children}</div>
    </div>
  );
}
