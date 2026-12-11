import { useState } from "react"
import { sanityClient, urlFor } from "../sanity"
import Link from "next/link"
import { isMultiple } from "../utils"
import DashboardMap from "../components/DashboardMap"
import PriceFilter from "../components/PriceFilter"

const Home = ({ properties }) => {
  const [priceFilter, setPriceFilter] = useState({ min: 0, max: Infinity })

  const filteredProperties = properties.filter((property) => {
    const price = property.pricePerNight
    return price >= priceFilter.min && price <= priceFilter.max
  })

  return (
    <>
      {properties && (
        <div className="main">
          <div className="feed-container">
            <h1>Places to stay near you</h1>
            <PriceFilter onFilterChange={setPriceFilter} />
            <div className="feed">
              {filteredProperties.map((property) => (
                <Link href={`property/${property.slug.current}`}>
                  <div key={property._id} className="card">
                    <img src={urlFor(property.mainImage)} />
                    <p>
                      {property.reviews.length} review
                      {isMultiple(property.reviews.length)}
                    </p>
                    <h3>{property.title}</h3>
                    <h3>
                      <b>£{property.pricePerNight}/per Night</b>
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
            {filteredProperties.length === 0 && (
              <p className="no-results">No properties found in this price range.</p>
            )}
          </div>
          <div className="map">
            <DashboardMap properties={filteredProperties} />
          </div>
        </div>
      )}
    </>
  )
}

export const getServerSideProps = async () => {
  const query = '*[ _type == "property"]'
  const properties = await sanityClient.fetch(query)

  if (!properties.length) {
    return {
      props: {
        properties: [],
      },
    }
  } else {
    return {
      props: {
        properties,
      },
    }
  }
}

export default Home
