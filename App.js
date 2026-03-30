import { StyleSheet, FlatList, Text, View, Platform, Button, TextInput} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { CheckBox } from '@rneui/themed';
import React, { useState } from 'react';

export default function App() {

  const [taskList, setTaskList]= useState([
    {key:"1", title:"Make Bed", completed:false},
    {key:"2", title:"Brush Teeth", completed:false},
    {key:"3", title:"Water Plant", completed:false},
    {key:"4", title:"Study", completed:false},
  ]);//default tasks

  const [newTaskTitle, setNewTaskTitle] = useState(""); //hold some empty space until a user types a name for a new task they want to add also lets us create a new task with the title

  const addingATask= () => { //Handles the process of taking the input and actually placing it into the list.
    const newTask ={
      key: (taskList.length + 1).toString(), //need to use the length of the list to create a unique key for each task, BUT since this is a number and keys are strings, we need to convert.
      title: newTaskTitle,
      completed: false,
    }

  setTaskList([...taskList, newTask]); //Copy old array with spread operator, then add new task to end of list.
  
  }

  const markTask = (key) => { //No actual clicking acknowledgement yet. This just searches for the appropriate task in the list and swaps it to completed so that the program knows who to strikethrough.
    setTaskList(taskList.map((item) => (
      item.key === key ? {...item, completed: !item.completed} : item
    )))  //Find right task, make sure it matches. Does it match? Great, let's flip the value to the opposite, then copy it using the spread operator.
  }

  //Here, we need to eventually check if an item is marked completed to display the appropriate text decoration. If it is: style={{textDecorationLine: 'line-through', textDecorationStyle: 'solid'}}
  
  let renderItem = ({ item }) => {
    return <View><Text style={item.completed ? {textDecorationLine: 'line-through', textDecorationStyle: 'solid'} : null}>{item.title}</Text>  
          <CheckBox checked={item.completed} onPress={ () => markTask(item.key)} /> </View>
  } 

  return (
    <View style={styles.container}>

      <Text>Your To-Do List:</Text>

      <FlatList
        data={taskList}
        renderItem={renderItem}
      />

      <TextInput placeholder="Task name" value={newTaskTitle} onChangeText={setNewTaskTitle}/>  

       <Button
          title="Add Task"
          color="#738cdd"
          onPress={addingATask} 
        />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 50,
    paddingTop: 50,
  },
});//styling

