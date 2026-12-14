const Course = ({course}) => {
    console.log('rendering courses including:', course.parts[1].name)

  const Header = ({content}) => {
    console.log(content)
    return (
          <h1>{content} </h1>
    )
  }

  const Part = (props) => {
    console.log(props.name) 
    console.log (props.exercises)
    return(
    <p>{props.name} {props.exercises}</p>
    )
  }

  const Content = ({parts}) => {
    console.log(parts[0].name)
    return (
      <div>
          {parts.map(part =>
            <Part key={part.id} name={part.name} exercises={part.exercises}/>
          )}
      </div>
    )
  }

 const Total = ({parts}) => {
    console.log('exercise in first part:', parts[0].exercises)
    const exercisesSum = parts.map((parts) => parts.exercises).reduce((acc, curr) => acc + curr, 0)
    
    
    return (
      <div>
        Number of exercises: {exercisesSum}
      </div>
    )
  }


    return(
      <div>
        <Header content = {course.name} />
        <Content parts = {course.parts}/>
        <Total parts = {course.parts} />
      </div>
    )
  }

  export default Course