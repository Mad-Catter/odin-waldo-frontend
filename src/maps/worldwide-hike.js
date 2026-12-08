import image from '../assets/limited-edit.jpg';
import waldoHead from '../assets/waldo-head.jpg';
import odlawHead from '../assets/odlaw-head.jpg';
import wandaHead from '../assets/wanda-head.jpg';
import wizardHead from '../assets/wizard-head.jpg';
import woofHead from '../assets/woof-head.jpg';

class Target {
	found = false;
	// topLeft and bottomRight should be in the form of {x: 0.5, y: 0.5} where x and y are percentages of the image width and height respectively
	// Head should be a link to a head image.
	constructor(topLeft, bottomRight, name, head) {
		this.topLeft = topLeft;
		this.bottomRight = bottomRight;
		this.name = name;
		this.head = head;
	}
}
const startingTargetState = [
	new Target(
		{
			x: 0.4185946872322194,
			y: 0.7311500380807312,
		},
		{
			x: 0.4524421593830334,
			y: 0.7943640517897944,
		},
		'waldo',
		waldoHead,
	),
	new Target(
		{
			x: 0.4290916880891174,
			y: 0.5868240670220868,
		},
		{
			x: 0.44794344473007713,
			y: 0.6332825590251333,
		},
		'wanda',
		wandaHead,
	),

	new Target(
		{
			x: 0.5764781491002571,
			y: 0.9421172886519421,
		},
		{
			x: 0.5966152527849186,
			y: 0.9801980198019802,
		},
		'odlaw',
		odlawHead,
	),
	new Target(
		{
			x: 0.6446015424164524,
			y: 0.7524752475247525,
		},
		{
			x: 0.6763067694944301,
			y: 0.7951256664127951,
		},
		'wizard',
		wizardHead,
	),
	new Target(
		{
			x: 0.568337617823479,
			y: 0.3008377760853008,
		},
		{
			x: 0.581191088260497,
			y: 0.32063975628332064,
		},
		'woof',

		woofHead,
	),
];
// Image is a seperate export to prevent the image from being included in a state that will be constantly updated
export { image, startingTargetState };
