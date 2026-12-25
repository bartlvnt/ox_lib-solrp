import { MultiSelect, Select } from "@mantine/core";
import { ISelect } from "../../../../typings";
import { Control, useController } from "react-hook-form";
import { FormValues } from "../../InputDialog";
import { useField } from "../label";
import { Icon } from "../../../../solrp/Icon";
import s from "../../form.module.css";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  row: ISelect;
  index: number;
  control: Control<FormValues>;
}

const SelectField: React.FC<Props> = (props) => {
  const controller = useController({
    name: `test.${props.index}.value`,
    control: props.control,
    rules: { required: props.row.required },
  });
  const { lebego, label, error } = useField(props.row, controller.fieldState.error);
  // The two arrows of the plan step through the choices without opening the list.
  const step = (by: number) => {
    const at = props.row.options.findIndex((one) => one.value === controller.field.value), n = props.row.options.length;
    if (n) controller.field.onChange(props.row.options[at < 0 ? (by > 0 ? 0 : n - 1) : (at + by + n) % n].value);
  };
  const arrows = lebego && !props.row.clearable && !props.row.disabled && (
    <span className={s.steps}>
      <button type="button" tabIndex={-1} aria-label="Előző" onClick={() => step(-1)}><Icon name="chevron-left" /></button>
      <button type="button" tabIndex={-1} aria-label="Következő" onClick={() => step(1)}><Icon name="chevron-right" /></button>
    </span>
  );

  return (
    <>
      {props.row.type === "select" ? (
        <Select
          data={props.row.options}
          value={controller.field.value}
          name={controller.field.name}
          ref={controller.field.ref}
          onBlur={controller.field.onBlur}
          onChange={controller.field.onChange}
          disabled={props.row.disabled}
          label={label}
              error={error}
              withinPortal={lebego}
          description={props.row.description}
          withAsterisk={!lebego && props.row.required}
          clearable={props.row.clearable}
          searchable={props.row.searchable}
          placeholder={lebego ? "Válassz" : undefined}
          {...(arrows ? { rightSection: arrows, rightSectionWidth: "calc(60 * var(--pu))" } : {})}
          icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
        />
      ) : (
        <>
          {props.row.type === "multi-select" && (
            <MultiSelect
              data={props.row.options}
              value={controller.field.value}
              name={controller.field.name}
              ref={controller.field.ref}
              onBlur={controller.field.onBlur}
              onChange={controller.field.onChange}
              disabled={props.row.disabled}
              label={label}
              error={error}
              withinPortal={lebego}
              description={props.row.description}
              withAsterisk={!lebego && props.row.required}
              clearable={props.row.clearable}
              searchable={props.row.searchable}
              maxSelectedValues={props.row.maxSelectedValues}
              icon={!lebego && props.row.icon && <LibIcon icon={props.row.icon} fixedWidth />}
            />
          )}
        </>
      )}
    </>
  );
};

export default SelectField;
