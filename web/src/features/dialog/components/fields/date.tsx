import { IDateInput } from "../../../../typings/dialog";
import { Control, useController } from "react-hook-form";
import { FormValues } from "../../InputDialog";
import { DatePicker, DateRangePicker } from "@mantine/dates";
import { useField } from "../label";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  row: IDateInput;
  index: number;
  control: Control<FormValues>;
}

// SolRP: Hungarian date order when the script gives no format.
const HU_DATE = "YYYY. MM. DD.";

const DateField: React.FC<Props> = (props) => {
  const controller = useController({
    name: `test.${props.index}.value`,
    control: props.control,
    rules: { required: props.row.required, min: props.row.min, max: props.row.max },
  });
  const { lebego, label, error } = useField(props.row, controller.fieldState.error);
  const empty = props.row.format || (lebego ? "ÉÉÉÉ. HH. NN." : HU_DATE);

  return (
    <>
      {props.row.type === "date" && (
        <DatePicker
          value={controller.field.value ? new Date(controller.field.value) : controller.field.value}
          name={controller.field.name}
          ref={controller.field.ref}
          onBlur={controller.field.onBlur}
          // Workaround to use timestamp instead of Date object in values
          onChange={(date) => controller.field.onChange(date ? date.getTime() : null)}
          label={label}
          error={error}
          withinPortal={lebego}
          description={props.row.description}
          placeholder={empty}
          disabled={props.row.disabled}
          inputFormat={props.row.format || HU_DATE}
          withAsterisk={!lebego && props.row.required}
          clearable={props.row.clearable}
          icon={!lebego && props.row.icon && <LibIcon fixedWidth icon={props.row.icon} />}
          minDate={props.row.min ? new Date(props.row.min) : undefined}
          maxDate={props.row.max ? new Date(props.row.max) : undefined}
        />
      )}
      {props.row.type === "date-range" && (
        <DateRangePicker
          value={
            controller.field.value
              ? controller.field.value[0]
                ? controller.field.value.map((date: Date) => new Date(date))
                : controller.field.value
              : controller.field.value
          }
          name={controller.field.name}
          ref={controller.field.ref}
          onBlur={controller.field.onBlur}
          onChange={(dates) =>
            controller.field.onChange(dates.map((date: Date | null) => (date ? date.getTime() : null)))
          }
          label={label}
          error={error}
          withinPortal={lebego}
          description={props.row.description}
          placeholder={empty}
          disabled={props.row.disabled}
          inputFormat={props.row.format || HU_DATE}
          withAsterisk={!lebego && props.row.required}
          clearable={props.row.clearable}
          icon={!lebego && props.row.icon && <LibIcon fixedWidth icon={props.row.icon} />}
          minDate={props.row.min ? new Date(props.row.min) : undefined}
          maxDate={props.row.max ? new Date(props.row.max) : undefined}
        />
      )}
    </>
  );
};

export default DateField;
