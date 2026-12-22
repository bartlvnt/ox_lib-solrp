import React from "react";
import { CardTitle } from "../../../solrp/Title";
import s from "../menu.module.css";

const Header: React.FC<{ title: string }> = ({ title }) => (
  <div className={s.head}>
    <CardTitle text={title} className={s.title} />
  </div>
);

export default React.memo(Header);
