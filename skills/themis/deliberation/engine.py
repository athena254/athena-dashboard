"""
Deliberation Engine - Manages the 6 council deliberation styles.
"""

from typing import List, Dict, Any, Callable
from dataclasses import dataclass
from enum import Enum

import sys
from pathlib import Path
_root = Path(__file__).parent.parent
sys.path.insert(0, str(_root))
from core.soul import DeliberationStyle, VoiceArchetype
from council.subagent import CouncilVoice, VoiceResponse


@dataclass
class RoundResult:
    """Results from a single deliberation round."""
    round_number: int
    responses: List[VoiceResponse]
    style: DeliberationStyle


class DeliberationEngine:
    """
    Executes deliberation according to different styles.

    Each style defines:
    - How many rounds
    - What each voice does in each round
    - How responses are structured
    """

    def __init__(self):
        self.style_handlers: Dict[DeliberationStyle, Callable] = {
            DeliberationStyle.SEQUENTIAL_REFINEMENT: self._sequential_refinement,
            DeliberationStyle.FREE_DELIBERATION: self._free_deliberation,
            DeliberationStyle.ADVERSARIAL_THEN_CONSENSUS: self._adversarial_then_consensus,
            DeliberationStyle.DEVIL_ADVOCATE_ROUNDS: self._devil_advocate_rounds,
            DeliberationStyle.PEER_REVIEW: self._peer_review,
            DeliberationStyle.GRAND_ASSEMBLY: self._grand_assembly,
        }

    def run(
        self,
        style: DeliberationStyle,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int = 2,
        max_rounds: int = 3,
    ) -> List[RoundResult]:
        """
        Run deliberation in the specified style.

        Returns list of RoundResult for each round.
        """
        handler = self.style_handlers.get(style)
        if not handler:
            # Default to free deliberation
            handler = self._free_deliberation

        return handler(voices, question, min_rounds, max_rounds)

    def _sequential_refinement(
        self,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int,
        max_rounds: int,
    ) -> List[RoundResult]:
        """
        Each voice builds on the last. Truth accumulates incrementally.
        Used for: analytical questions
        """
        results = []
        previous_responses = []

        for round_num in range(1, max_rounds + 1):
            round_responses = []

            for voice in voices:
                response = voice.speak(question, round_num, previous_responses)
                round_responses.append(response)
                # Next voice sees this response immediately
                previous_responses.append({
                    "voice": voice.archetype.value,
                    "response": response.response,
                })

            results.append(RoundResult(
                round_number=round_num,
                responses=round_responses,
                style=DeliberationStyle.SEQUENTIAL_REFINEMENT,
            ))

            if round_num >= min_rounds:
                # Could add convergence check here
                pass

        return results

    def _free_deliberation(
        self,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int,
        max_rounds: int,
    ) -> List[RoundResult]:
        """
        All voices speak freely in Round 1, then respond to collective.
        Used for: creative questions
        """
        results = []
        previous_round_responses = []

        for round_num in range(1, max_rounds + 1):
            round_responses = []

            for voice in voices:
                response = voice.speak(question, round_num, previous_round_responses)
                round_responses.append(response)

            results.append(RoundResult(
                round_number=round_num,
                responses=round_responses,
                style=DeliberationStyle.FREE_DELIBERATION,
            ))

            # Prepare context for next round
            previous_round_responses = [
                {"voice": v.archetype.value, "response": r.response}
                for v, r in zip(voices, round_responses)
            ]

            if round_num >= min_rounds:
                pass

        return results

    def _adversarial_then_consensus(
        self,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int,
        max_rounds: int,
    ) -> List[RoundResult]:
        """
        Voices take opposing positions first, then forced synthesis.
        Used for: ethical/philosophical questions
        """
        results = []

        # Round 1: Take positions (for/against)
        round_responses = []
        for i, voice in enumerate(voices):
            # Alternate positions for first round
            position_hint = "Take a clear position FOR the proposition." if i % 2 == 0 else "Take a clear position AGAINST the proposition."
            positioned_question = f"{question}\n\n{position_hint}"
            response = voice.speak(positioned_question, 1, [])
            round_responses.append(response)

        results.append(RoundResult(
            round_number=1,
            responses=round_responses,
            style=DeliberationStyle.ADVERSARIAL_THEN_CONSENSUS,
        ))

        # Round 2+: Synthesize and find common ground
        previous_round = [
            {"voice": v.archetype.value, "response": r.response}
            for v, r in zip(voices, round_responses)
        ]

        for round_num in range(2, max_rounds + 1):
            round_responses = []
            for voice in voices:
                response = voice.speak(question, round_num, previous_round)
                round_responses.append(response)

            results.append(RoundResult(
                round_number=round_num,
                responses=round_responses,
                style=DeliberationStyle.ADVERSARIAL_THEN_CONSENSUS,
            ))

            previous_round = [
                {"voice": v.archetype.value, "response": r.response}
                for v, r in zip(voices, round_responses)
            ]

        return results

    def _devil_advocate_rounds(
        self,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int,
        max_rounds: int,
    ) -> List[RoundResult]:
        """
        One designated challenger attacks every proposal.
        Used for: strategic questions
        """
        results = []
        previous_round_responses = []

        # Identify devil's advocate (use Critic or Devil's Advocate archetype if present)
        devil_idx = 0
        for i, voice in enumerate(voices):
            if voice.archetype in [VoiceArchetype.DEVIL_ADVOCATE, VoiceArchetype.CRITIC]:
                devil_idx = i
                break

        for round_num in range(1, max_rounds + 1):
            round_responses = []

            for i, voice in enumerate(voices):
                if i == devil_idx:
                    # Devil's advocate challenges
                    challenge_prompt = f"{question}\n\nChallenge this proposal. Find weaknesses, risks, and unintended consequences."
                    response = voice.speak(challenge_prompt, round_num, previous_round_responses)
                else:
                    response = voice.speak(question, round_num, previous_round_responses)
                round_responses.append(response)

            results.append(RoundResult(
                round_number=round_num,
                responses=round_responses,
                style=DeliberationStyle.DEVIL_ADVOCATE_ROUNDS,
            ))

            previous_round_responses = [
                {"voice": v.archetype.value, "response": r.response}
                for v, r in zip(voices, round_responses)
            ]

        return results

    def _peer_review(
        self,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int,
        max_rounds: int,
    ) -> List[RoundResult]:
        """
        Scholar presents → reviewers challenge → scholar revises.
        Used for: research questions
        """
        results = []

        # Find scholar if present
        scholar_idx = 0
        for i, voice in enumerate(voices):
            if voice.archetype == VoiceArchetype.SCHOLAR:
                scholar_idx = i
                break

        # Round 1: Scholar presents
        round_responses = []
        for i, voice in enumerate(voices):
            if i == scholar_idx:
                present_prompt = f"{question}\n\nPresent your findings with evidence and citations where possible."
                response = voice.speak(present_prompt, 1, [])
            else:
                response = voice.speak(question, 1, [])
            round_responses.append(response)

        results.append(RoundResult(
            round_number=1,
            responses=round_responses,
            style=DeliberationStyle.PEER_REVIEW,
        ))

        # Round 2+: Reviewers challenge, scholar responds
        previous_round = [
            {"voice": v.archetype.value, "response": r.response}
            for v, r in zip(voices, round_responses)
        ]

        for round_num in range(2, max_rounds + 1):
            round_responses = []
            for i, voice in enumerate(voices):
                if i == scholar_idx:
                    revise_prompt = f"{question}\n\nRespond to the reviewers' challenges. Revise your position where warranted, defend where necessary."
                    response = voice.speak(revise_prompt, round_num, previous_round)
                else:
                    review_prompt = f"{question}\n\nReview and challenge the scholar's claims. Demand evidence, question methodology."
                    response = voice.speak(review_prompt, round_num, previous_round)
                round_responses.append(response)

            results.append(RoundResult(
                round_number=round_num,
                responses=round_responses,
                style=DeliberationStyle.PEER_REVIEW,
            ))

            previous_round = [
                {"voice": v.archetype.value, "response": r.response}
                for v, r in zip(voices, round_responses)
            ]

        return results

    def _grand_assembly(
        self,
        voices: List[CouncilVoice],
        question: str,
        min_rounds: int,
        max_rounds: int,
    ) -> List[RoundResult]:
        """
        All voices, maximum rounds, full deliberation.
        Used for: universal/complex questions
        """
        # Grand assembly uses max rounds
        return self._free_deliberation(voices, question, min_rounds, max(3, max_rounds))
