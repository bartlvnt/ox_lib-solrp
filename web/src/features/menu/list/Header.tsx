import React from "react";
import { AccentTitle } from "../../../solrp/Title";
import s from "../menu.module.css";

const Header: React.FC<{ title: string }> = ({ title }) => (
  <div className={s.head}>
    <AccentTitle text={title} className={s.title} />
  </div>
);

export default React.memo(Header);
