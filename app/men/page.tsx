import CatalogPage from '../catalog/page'
export const dynamic = 'force-dynamic'
export default function MenPage({ searchParams }: any) { return <CatalogPage searchParams={{ ...searchParams, gender: 'men' }} /> }
