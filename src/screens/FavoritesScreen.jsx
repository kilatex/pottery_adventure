import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'
import TextInputField from '../components/TextInputField'

export default function FavoritesScreen({ fields, values, onChange, onSubmit }) {
  const isValid = fields.every((field) => values[field.id]?.trim())

  return (
    <ScreenCard
      title="Personal Favorites"
      subtitle="Fill this out so the date planners can pretend this is very official."
      footer={
        <PrimaryButton disabled={!isValid} onClick={onSubmit}>
          Continue
        </PrimaryButton>
      }
    >
      {fields.map((field) => (
        <TextInputField
          key={field.id}
          label={field.label}
          value={values[field.id] ?? ''}
          placeholder={field.placeholder}
          onChange={(value) => onChange(field.id, value)}
        />
      ))}
    </ScreenCard>
  )
}
