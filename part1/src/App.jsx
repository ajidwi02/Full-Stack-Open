const Header = (props) => {
  console.log(props);

  return (
    <div>
      <p>{props.course}</p>
    </div>
  );
};

const Content = (props) => {
  console.log(props);

  return (
    <div className="">
      <p>
        {props.parts} {props.exercises}
      </p>
    </div>
  );
};

const Total = (props) => {
  console.log(props);
  return (
    <div className="">
      <p>
        Number of exercises{" "}
        {props.exercises1 + props.exercises2 + props.exercises3}
      </p>
    </div>
  );
};

const Part = (props) => {
  console.log(props);

  return (
    <div>
      <p>{props.name}</p>
    </div>
  );
};

const App = () => {
  const course = "Half Stack application development";
  const contentValues = [
    { name: "Fundamentals of React", number: 10 },
    { name: "Using props to pass data", number: 7 },
    { name: "State of a component", number: 14 },
  ];

  return (
    <div>
      {/* Exercise 1.1 */}
      <Header course={course} />
      <Content
        parts={contentValues[0].name}
        exercises={contentValues[0].number}
      />
      <Content
        parts={contentValues[1].name}
        exercises={contentValues[1].number}
      />
      <Content
        parts={contentValues[2].name}
        exercises={contentValues[2].number}
      />
      <Total
        exercises1={contentValues[0].number}
        exercises2={contentValues[1].number}
        exercises3={contentValues[2].number}
      />
      {/* Exercise 1.2 */}
      <Part name={contentValues[0].name} />
      <Part name={contentValues[1].name} />
      <Part name={contentValues[2].name} />
    </div>
  );
};

export default App;
