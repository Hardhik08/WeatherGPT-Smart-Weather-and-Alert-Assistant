const prompts = [
  'Can I travel tomorrow morning?',
  'Check the weather at my location',
  'Show rainfall on the map',
  'Find a route to my destination',
  'Is there heavy rain along my route?',
  'Show traffic conditions',
  'Find an alternative route',
]

export default function SuggestedPrompts({ onSelect, disabled }) {
  return (
    <div className="suggested-prompts">
      {prompts.map((prompt) => (
        <button
          type="button"
          key={prompt}
          onClick={() => onSelect(prompt)}
          disabled={disabled}
        >
          {prompt}
        </button>
      ))}
    </div>
  )
}
