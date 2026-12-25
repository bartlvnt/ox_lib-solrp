import { NumberInput } from "@mantine/core";
import { INumber } from "../../../../typings/dialog";
import { Control, useController } from "react-hook-form";
import { FormValues } from "../../InputDialog";
import { limits } from "../limits";
import { useField } from "../label";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  row: INumber;
  index: number;
  control: Control<FormValues>;
}

const NumberField: React.FC<Props> = (props) => {
  const controller = useController({
    name: `test.${props.index}.value`,
    control: props.control,
    defaultValue: props.row.default,
    rules: { required: props.row.required, ...limits(props.row.min, props.row.max) },
  });
  const { lebego, label, error } = useField(props.row, controller.fieldState.error);

  return (
    <NumberInput
      value={controller.field.value}
      name={controller.field.name}
      ref={controller.field.ref}
      onBlur={controller.field.onBlur}
      onChange={controller.field.onChange}
      label={label}
      error={error}
      description={props.row.description}
      defaultValue={props.row.default}
      min={props.row.min}
      max={props.row.max}
      step={props.row.step}
      precision={props.row.precision}
      disabled={props.row.disabled}
      icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
      withAsterisk={!lebego && props.row.required}
    />
  );
};

export default NumberField;
