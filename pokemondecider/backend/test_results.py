import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))

import base
from sixth_pokemon_GA import GenAlg


class MultiResultGenerationTests(unittest.TestCase):
    def setUp(self):
        self._orig_cwd = os.getcwd()
        os.chdir(os.path.dirname(__file__))
        base.pokemonTeam.clear()
        self.client = base.api.test_client()

    def tearDown(self):
        base.pokemonTeam.clear()
        os.chdir(self._orig_cwd)

    def test_button_pressed_returns_open_slots_plus_one_results(self):
        chosen = ['Bulbasaur', 'Charmander', 'Squirtle', 'Pikachu', 'Eevee']
        for count in range(0, 6):
            base.pokemonTeam.clear()
            for idx, name in enumerate(chosen[:count], start=1):
                base.pokemonTeam[str(idx)] = name

            resp = self.client.post('/buttonPressed', json={'buttonPressed': True})
            self.assertEqual(resp.status_code, 200)
            result = resp.get_json()['result']
            expected_count = 6 - count
            self.assertEqual(len(result), expected_count)
            self.assertEqual(len(set(result)), expected_count)
            for mon in result:
                self.assertNotIn(mon, chosen[:count])

    def test_mutate_with_partial_team_does_not_raise_index_error(self):
        model = GenAlg('PokemonStats.csv', maxGenerations=2, populationSize=4)
        model.user_pokemon = ['Bulbasaur', 'Ivysaur', 'Venusaur', 'Charmander', 'Charmeleon']
        model.genDriver()
        team = ['Bulbasaur']
        model.mutate(team, 1.0, model.gen)
        self.assertEqual(len(team), 1)
        self.assertNotIn(team[0], model.user_pokemon)

    def test_pokedata_missingno_on_empty_slot_does_not_error(self):
        resp = self.client.post('/PokeData', json={'name': 'MissingNo.', 'label': {'label': '1'}})
        self.assertEqual(resp.status_code, 200)


if __name__ == '__main__':
    unittest.main()
