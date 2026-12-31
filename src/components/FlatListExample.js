
import React, {Component} from 'react';
import {StyleSheet, View, Text, FlatList, Image, TouchableOpacity, TextInput} from 'react-native';

import axios from 'axios';

export default class FlatListExample extends Component {
	state = {
		text: '',
		contacts: [],
		allContacts: [],
		refreshing: false
	};

	componentDidMount() {
		this.getContacts();
	}

	// API üzerinden 30 kullanıcı bilgisi çekilir
	getContacts = async () => {
		try {
			const { data: { results: contacts } } = await axios.get('https://randomuser.me/api/?results=30');

			this.setState({
				contacts,
				allContacts: contacts,
				refreshing: false
			});

			console.log(contacts);
		} catch (error) {
			console.log('API Hatası:', error);
			this.setState({refreshing: false});
		}
	};

	// Ekranı aşağı çekince kullanıcılar yeniden yüklenir
	onRefresh = () => {
		this.setState({
			refreshing: true,
			text: ''
		}, () => {
			this.getContacts();
		});
	};

	// Kullanıcıların listede gösterilecek görünümü oluşturulur
	renderContactsItem = ({item, index}) => {
		return (
			<TouchableOpacity style={[styles.itemContainer, {backgroundColor: index % 2 === 1 ? '#fafafa' : ''}]}>
				<Image
					style={styles.avatar}
					source={{uri: item.picture.thumbnail}}
				/>
				<View style={styles.textContainer}>
					<Text style={styles.name}>{item.name.first} {item.name.last}</Text>
					<Text>{item.location.state}</Text>
				</View>
			</TouchableOpacity>
		)
	};

	// Kullanıcılar isim ve eyalet bilgisine göre filtrelenir
	searchFilter = text => {
		const newData = this.state.allContacts.filter(item => {
			const listItem = `${item.name.first} ${item.name.last} ${item.location.state}`;

			return listItem.toLowerCase().includes(text.toLowerCase());
		});

		this.setState({
			contacts: newData,
		});
	};

	// Arama alanı oluşturulur
	renderHeader = () => {
		const {text} = this.state;
		return (
			<View style={styles.searchContainer}>
				<TextInput
					onChangeText={text => {
						this.setState({
							text,
						});

						this.searchFilter(text);
					}}
					value={text}
					placeholder="Search..."
					style={styles.searchInput}/>
			</View>
		)
	};

	render() {
		return (
			<FlatList
				ListHeaderComponent={this.renderHeader()}
				renderItem={this.renderContactsItem}
				keyExtractor={item => item.login.uuid}
				data={this.state.contacts}
				refreshing={this.state.refreshing}
				onRefresh={this.onRefresh}
			/>
		);
	}
}

const styles = StyleSheet.create({
	itemContainer: {
		flex: 1,
		flexDirection: 'row',
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: '#eee'
	},
	avatar: {
		width: 50,
		height: 50,
		borderRadius: 25,
		marginHorizontal: 10
	},
	textContainer: {
		justifyContent: 'space-around'
	},
	name: {
		fontSize: 16
	},
	searchContainer: {
		padding: 10
	},
	searchInput: {
		fontSize: 16,
		backgroundColor: '#f9f9f9',
		padding: 10
	}
});
