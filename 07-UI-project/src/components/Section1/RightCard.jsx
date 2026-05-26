import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className='h-full w-80 bg-red-600 rounded-4xl shrink-0 overflow-hidden relative'>
            <img className='h-full w-full object-cover' src={props.img} alt="working wormen" />
            <RightCardContent color={props.color} id={props.id} tag={props.tag}/>
        </div>
    )
}

export default RightCard
