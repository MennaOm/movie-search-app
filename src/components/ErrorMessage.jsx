export default function ErrorMessage({ message = 'Something went wrong.' }) {
  return (
    <div className="error" role="alert">
      ⚠️ {message}
    </div>
  )
}
