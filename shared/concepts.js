export const concepts = [
  {
    id: '01-components',
    title: 'Components & JSX',
    description: 'SFC templates vs function components + JSX',
    available: true,
  },
  {
    id: '02-props-events',
    title: 'Props & Events',
    description: 'props + $emit vs props + callback functions',
    available: true,
  },
  {
    id: '03-local-state',
    title: 'Local State',
    description: 'ref / reactive vs useState',
    available: true,
  },
  {
    id: '04-derived-state',
    title: 'Derived State',
    description: 'computed vs useMemo',
    available: false,
  },
  {
    id: '05-side-effects',
    title: 'Side Effects',
    description: 'watch / onMounted vs useEffect',
    available: false,
  },
  {
    id: '06-lists-conditionals',
    title: 'Lists & Conditionals',
    description: 'v-for / v-if vs map / &&',
    available: false,
  },
  {
    id: '07-forms',
    title: 'Forms',
    description: 'v-model vs controlled inputs',
    available: false,
  },
  {
    id: '08-composition',
    title: 'Composition',
    description: 'composables vs custom hooks',
    available: false,
  },
  {
    id: '09-context',
    title: 'Context',
    description: 'provide / inject vs useContext',
    available: false,
  },
  {
    id: '10-routing',
    title: 'Routing',
    description: 'Vue Router vs React Router',
    available: false,
  },
  {
    id: '11-global-state',
    title: 'Global State',
    description: 'Pinia vs Zustand / Context',
    available: false,
  },
]

export function getConcept(id) {
  return concepts.find((concept) => concept.id === id)
}
