/**
 * Normalizes a user object from our own backend (server/) into the flat
 * shape used throughout the UI: { id, name, companyName, role, country }.
 *
 * Our backend already returns companyName/role/country as flat fields
 * (see server/src/controllers/userController.js), not nested under
 * company/address the way the original dummyjson.com/users response was —
 * so this reads them directly instead of drilling into rawUser.company.name.
 */
export const mapUser = (rawUser) => ({
  id: rawUser.id,
  name: `${rawUser.firstName ?? ''} ${rawUser.lastName ?? ''}`.trim(),
  companyName: rawUser.companyName ?? 'N/A',
  role: rawUser.role ?? 'N/A',
  country: rawUser.country ?? 'N/A',
  email: rawUser.email ?? '',
  image: rawUser.image ?? '',
})

/**
 * Builds a new local user record from Add User form input.
 * Still never touches the API — id is generated client-side.
 */
export const createUserFromForm = ({ name, companyName, role, country, email }) => {
  const id = Date.now()
  return {
    id,
    name: name.trim(),
    companyName: companyName.trim(),
    role: role.trim(),
    country: country.trim(),
    email: email.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@example.com`,
    image: '',
  }
}