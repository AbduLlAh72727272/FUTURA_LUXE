import CatalogPage from '../catalog/page'
export const dynamic = 'force-dynamic'
export default function WomenPage({ searchParams }: any) { return <CatalogPage searchParams={{ ...searchParams, gender: 'women' }} /> }
