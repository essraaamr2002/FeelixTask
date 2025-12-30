import { FormControl, FormLabel, Input } from "@chakra-ui/react";

export default function FormField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <FormControl>
      <FormLabel color="whiteAlpha.800">{label}</FormLabel>
      <Input
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        bg="blackAlpha.400"
        border="1px solid"
        borderColor="whiteAlpha.300"
        _hover={{ borderColor: "blue.300" }}
        _focus={{ borderColor: "blue.300", boxShadow: "0 0 0 1px #63B3ED" }}
      />
    </FormControl>
  );
}
