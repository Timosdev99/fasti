const Tools = [
  {
    name: "FastPay-SDK",
    link: "#"
  },
  {
    name: "Gaia",
    link: "#"
  },

]

const DropCard = () => {
  const items = [...Tools]
  return (
    <div>
      {
        items.map((items, i) => (
          <div
            key={i}
          >
            {items.name}
          </div>
        ))
      }
    </div>
  )
}
