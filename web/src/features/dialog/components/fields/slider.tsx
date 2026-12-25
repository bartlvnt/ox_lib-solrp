import { Input, Slider } from "@mantine/core";
import { ISlider } from "../../../../typings/dialog";
import { Control, useController } from "react-hook-form";
import { FormValues } from "../../InputDialog";
import { parted, useField } from "../label";
import s from "../../form.module.css";

interface Props {
  row: ISlider;
  index: number;
  control: Control<FormValues>;
}

const SliderField: React.FC<Props> = (props) => {
  const controller = useController({
    name: `test.${props.index}.value`,
    control: props.control,
    defaultValue: props.row.default ?? props.row.min ?? 0,
  });

  const { lebego } = useField(props.row);
  if (lebego) {
    // "Súlyhatár (kg)": what is in the brackets is the unit of the number.
    const [name, unit] = parted(props.row.label);
    const min = props.row.min ?? 0, max = props.row.max ?? 100, value = Number(controller.field.value ?? min);
    return (
      <div>
        <div className={s.slide}><span>{name}</span><b>{value.toLocaleString("hu-HU")}{unit && !/\d/.test(unit) ? ` ${unit}` : ""}</b></div>
        <div className={s.bar}>
          <Slider value={value} name={controller.field.name} ref={controller.field.ref} onBlur={controller.field.onBlur} onChange={controller.field.onChange} min={min} max={max} step={props.row.step} disabled={props.row.disabled} label={null} thumbLabel={name} />
        </div>
      </div>
    );
  }
  return (
    // SolRP: the same label as every other field (Input.Wrapper is styled in the theme).
    <Input.Wrapper label={props.row.label}>
      <Slider
        mb={22}
        value={controller.field.value}
        name={controller.field.name}
        ref={controller.field.ref}
        onBlur={controller.field.onBlur}
        onChange={controller.field.onChange}
        defaultValue={props.row.default ?? props.row.min ?? 0}
        min={props.row.min}
        max={props.row.max}
        step={props.row.step}
        disabled={props.row.disabled}
        marks={[
          { value: props.row.min ?? 0, label: props.row.min ?? 0 },
          { value: props.row.max ?? 100, label: props.row.max ?? 100 },
        ]}
      />
    </Input.Wrapper>
  );
};

export default SliderField;
